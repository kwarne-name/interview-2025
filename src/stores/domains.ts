import { defineStore } from "pinia";
import { ref } from "vue";
import { type Domain, getDomains } from "../queries/getDomains";

/**
 * Create a fetchDomains function that will utilize the getDomains function to "fetch" domains based on
 * domain name. Make sure to keep track of loading state.
 */

export const useDomainsStore = defineStore("domains", () => {
  // State
  const domains = ref<Domain[]>([]);
  const loading = ref(false);

  return {
    domains,
    loading,
  };
});
