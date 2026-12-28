<script lang="ts">
  import { onMount } from 'svelte';
  import { RILAQ_URL } from '#lib/models';
  import Bear from './Bear.svelte';
  import Icon from './Icon.svelte';

  // Tevy sneaks a look over a card in the corner that recommends rilaq.
  let { compact = false }: { /** Small and later, for pages with details in that corner. */ compact?: boolean } = $props();

  let shown = $state(false);

  onMount(() => {
    const timer = setTimeout(() => (shown = true), compact ? 1500 : 400);
    return () => clearTimeout(timer);
  });
</script>

{#if shown}
  <aside class:compact aria-labelledby="recommend-title">
    <div class="bear"><Bear size={104} eyes={1.5} track /></div>
    <a class="picture" href={RILAQ_URL} target="_blank" tabindex="-1" aria-hidden="true">
      <img src="/rilaq.webp" alt="" width="720" height="314" />
    </a>
    <div class="text">
      <h2 class="display" id="recommend-title">Need animated guns?</h2>
      <p>Try rilaq, our other site: free guns for your game, with reloads and more.</p>
      <div class="actions">
        <a class="btn primary" href={RILAQ_URL} target="_blank">See the guns</a>
        <button type="button" class="btn" onclick={() => (shown = false)} aria-label="Close"><Icon name="x" /></button>
      </div>
    </div>
  </aside>
{/if}

<style>
  aside {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 20;
    width: 340px;
    border: 1px solid var(--line-strong);
    border-radius: 14px;
    background: var(--raised);
    box-shadow: var(--shadow);
    animation: rise 0.55s cubic-bezier(0.2, 0.9, 0.3, 1) both;
  }

  /* Cut off at the card's edge, just below the eyes, so the teddy hides behind it. */
  .bear {
    position: absolute;
    bottom: calc(100% + 1px);
    left: 20px;
    height: 57px;
    clip-path: inset(-60px -20px 0);
  }

  .bear > :global(svg) {
    transform-origin: 50% 100%;
    transition: translate 0.45s cubic-bezier(0.3, 1.4, 0.5, 1);
    animation:
      creep 1.7s ease-in-out 0.35s both,
      sneak 9s ease-in-out 2.6s infinite;
  }

  /* Pointed at, it comes out and smiles. */
  aside:hover .bear > :global(svg) {
    translate: 0 -27px;
  }

  .picture {
    display: block;
    overflow: hidden;
    border-radius: 13px 13px 0 0;
    background: var(--muzzle);
  }

  /* Multiplied, the grey studio backdrop takes the warm color behind it. */
  img {
    display: block;
    width: 100%;
    height: auto;
    mix-blend-mode: multiply;
  }

  .text {
    padding: 14px 16px 16px;
  }

  h2 {
    font-size: 20px;
  }

  p {
    margin: 5px 0 12px;
    color: var(--muted);
  }

  .actions {
    display: flex;
    gap: 8px;
  }

  .primary {
    flex: 1;
  }

  button {
    width: 34px;
    padding: 0;
  }

  /* Only the widest screens have an empty corner beside the details. */
  @media (max-width: 2399px) {
    .compact .picture {
      display: none;
    }

    .compact .text {
      padding-top: 20px;
    }
  }

  @keyframes rise {
    from {
      transform: translateY(calc(100% + 20px));
    }
  }

  /* The ears first, a moment of waiting, then the eyes. */
  @keyframes creep {
    from {
      transform: translateY(75%);
    }
    35%,
    62% {
      transform: translateY(36%);
    }
  }

  /* A look to each side, then down behind the card and up again. */
  @keyframes sneak {
    0%,
    8%,
    58%,
    66%,
    88%,
    100% {
      transform: none;
    }
    18%,
    28% {
      transform: translateX(7px) rotate(5deg);
    }
    40%,
    50% {
      transform: translateX(-7px) rotate(-5deg);
    }
    71%,
    79% {
      transform: translateY(40%);
    }
  }

  @media (max-width: 640px) {
    aside {
      right: 12px;
      bottom: 12px;
      left: 12px;
      width: auto;
    }

    .picture {
      display: none;
    }

    .text {
      padding-top: 20px;
    }
  }
</style>
