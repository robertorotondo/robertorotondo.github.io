<template>
  <div>
    <AppPreloader />
    <div class="oi_container_holder">
      <AppHeader />
      <div class="clearfix" />
      <div class="container">
        <div class="this_page oi_page_holder">
          <slot />
        </div>
      </div>
    </div>
    <div class="clearfix" />
    <AppFooter />
    <WhatsAppButton />
  </div>
</template>
