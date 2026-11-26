/*
  State that stays the same in the presenter view and the main (audience) window.

  Slidev syncs slide and click position between its windows, but NOT the state inside your own
  Vue components. A button clicked in the presenter view only changes the presenter view, and the
  audience sees nothing. Use this instead of ref() for anything a click changes:

    import { useSynced } from '../composables/useSynced'
    const votes = useSynced('poll-1', { a: 0, b: 0 })   // key must be unique per component instance
    votes.value.a++                                       // shows up in every open window

  Works between windows of the same browser (BroadcastChannel), which is how you present: presenter
  view in one window, main view in the other (or shared in Meet). A window opened later asks the
  others for the current state.

  Async work (an API call, a timer): run it in ONE window only, the one that was clicked, and write
  the result into the synced state. Don't trigger the call in every window, or each window fetches
  its own, different result.
*/
import { onBeforeUnmount, ref, watch, type Ref } from 'vue'

export function useSynced<T>(key: string, initial: T): Ref<T> {
  const state = ref(structuredClone(initial)) as Ref<T>
  if (typeof BroadcastChannel === 'undefined') return state

  const channel = new BroadcastChannel(`yz-sync:${key}`)
  let applying = false

  channel.onmessage = (e: MessageEvent<{ type: 'set' | 'hello'; value?: T }>) => {
    if (e.data?.type === 'hello') { channel.postMessage({ type: 'set', value: JSON.parse(JSON.stringify(state.value)) }); return }
    if (e.data?.type !== 'set') return
    applying = true
    state.value = e.data.value as T
    queueMicrotask(() => { applying = false })
  }

  watch(state, (v) => {
    if (!applying) channel.postMessage({ type: 'set', value: JSON.parse(JSON.stringify(v)) })
  }, { deep: true, flush: 'sync' })

  channel.postMessage({ type: 'hello' })
  onBeforeUnmount(() => channel.close())
  return state
}
