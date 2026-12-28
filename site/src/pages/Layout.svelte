<script lang="ts">
  import '../fonts.css';
  import '../app.css';
  import Recommend from '#lib/components/Recommend.svelte';
  import SiteHeader from '#lib/components/SiteHeader.svelte';
  import SiteFooter from '#lib/components/SiteFooter.svelte';

  // corner: the page has details in the bottom right corner, so what floats there stays small.
  let { children, corner = false } = $props();
</script>

<div class="page">
  <SiteHeader />
  <main>{@render children()}</main>
  <SiteFooter />
  <Recommend compact={corner} />
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
  }

  main {
    flex: 1;
    width: 100%;
    min-width: 0;
  }
</style>
