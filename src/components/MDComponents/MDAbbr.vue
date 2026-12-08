<template>
    <span
        class="MDAbbr"
        tabindex="0"
        @pointerenter="onPointerEnter"
        @pointerleave="onPointerLeave"
        @click="onClick"
        @keydown.enter="onClick"
    >
        <!-- QTooltip ignores all pointer events, so links inside would not be clickable.
             we use a QMenu and handle opening / closing ourself. -->
        <slot></slot
        ><q-menu
            v-model="showing"
            no-parent-event
            no-focus
            no-refocus
            anchor="top middle"
            self="bottom middle"
            class="MDAbbrDescription bg-amber text-black shadow-4"
            max-width="min(40em, 95vw)"
            ><div
                class="MDAbbrDescriptionContent"
                @pointerenter="onPointerEnter"
                @pointerleave="onPointerLeave"
                @click.capture="openLinkInNewTab"
                @click.stop
            >
                <slot name="abbrDescription"></slot></div
        ></q-menu>
    </span>
</template>

<script setup>
import { onBeforeUnmount, ref } from 'vue'

// time to move the mouse from the word into the popup (and over the gap between them)
const HIDE_DELAY_MS = 300

const showing = ref(false)
let hideTimer = null

const cancelHide = () => clearTimeout(hideTimer)

// touch devices fire enter/leave around every tap - there only the click counts.
const onPointerEnter = (event) => {
    if (event.pointerType === 'touch') return
    cancelHide()
    showing.value = true
}

const onPointerLeave = (event) => {
    if (event.pointerType === 'touch') return
    cancelHide()
    hideTimer = setTimeout(() => (showing.value = false), HIDE_DELAY_MS)
}

const onClick = (event) => {
    cancelHide()
    // a mouse click on an already hovered word must not close the popup again
    showing.value = event.pointerType === 'mouse' ? true : !showing.value
}

// the popup content comes from markdown, raw HTML and <router-link>, so we set the target
// here. capture phase: this has to happen before the router handles the click.
const openLinkInNewTab = (event) => {
    const link = event.target.closest('a')
    if (!link) return
    link.target = '_blank'
    link.rel = 'noopener'
}

onBeforeUnmount(cancelHide)
</script>

<style lang="sass" scoped>
.MDAbbr
    text-decoration: underline dotted
    cursor: help
</style>

<!-- we need unscoped css here! -->
<style lang="sass">
.q-menu.MDAbbrDescription
    .MDAbbrDescriptionContent
        padding: 6px 10px
        font-size: 0.8rem
    a
        color: inherit
        text-decoration: underline
        overflow-wrap: anywhere
    h1
        font-size: 1.5rem
        line-height: 110%
        margin-top: 0.5rem
        margin-bottom: 0.5rem
    p
        margin-bottom: 0.5rem
</style>
