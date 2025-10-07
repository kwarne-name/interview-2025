<template>
  <div>
  </div>
</template>

<script setup lang="ts">
/**
 * - This component should leverage the useDomainsStore().fetchDomains() function to
 * fetch the domains and display them in a list.
 * - Create a child component to display each domain item.
 * - There should be a text input box to reactively update the keyword, and a search
 * button to kickoff a new domain fetch.
 * - Show a loading spinner while the domains are being fetched. As tracked by the pinia store.
 * - Show an error message if the domains fail to fetch. As tracked by the pinia store.
 * - Show a message if there are no domains found.
 * - Show a message if the domains are fetched successfully.
 * - Show a message if the domains are fetched successfully.
 */

import { ref } from "vue";
import { useDomainsStore } from "../stores/domains";

const domainsStore = useDomainsStore();
const keyword = ref("cooldomainname");

// domainsStore.fetchDomains(keyword.value)
</script>

<style scoped></style>
