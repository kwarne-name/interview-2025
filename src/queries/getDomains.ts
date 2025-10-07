export interface Domain {
  id: number;
  name: string;
  status: string;
  expiryDate: string;
  autoRenew: boolean;
  privacyEnabled: boolean;
}

// Generate domains based on keyword search
const generateDomains = (keyword?: string): Domain[] => {
  const domains: Domain[] = [];
  const statuses = ["active", "expired", "pending", "suspended"];
  const extensions = [
    ".com",
    ".org",
    ".net",
    ".io",
    ".co",
    ".dev",
    ".app",
    ".tech",
  ];

  // If no keyword provided, generate some default domains
  if (!keyword || keyword.trim() === "") {
    const defaultKeywords = ["tech", "business", "creative", "digital", "app"];
    keyword = defaultKeywords[Math.floor(Math.random() * defaultKeywords.length)];
  }

  const searchTerm = keyword.toLowerCase().trim();

  // Simulate "no domains found" for nonsense keywords
  const nonsenseKeywords = [
    "asdfghjkl", "qwertyuiop", "zxcvbnm", "123456789", "abcdefghijklmnop",
    "nonsense", "gibberish", "random", "junk", "trash", "garbage",
    "asdf", "qwer", "zxcv", "hjkl", "uiop", "bnm", "tyui", "fghj",
    "1234", "5678", "9012", "3456", "7890", "2468", "1357", "9753"
  ];

  // Check if keyword is nonsense (too short, too long, or matches nonsense patterns)
  const isNonsense = searchTerm.length < 2 ||
    searchTerm.length > 20 ||
    nonsenseKeywords.includes(searchTerm) ||
    /^[0-9]+$/.test(searchTerm) || // Only numbers
    /^[^a-zA-Z0-9]+$/.test(searchTerm) || // Only special characters
    /(.)\1{3,}/.test(searchTerm); // Repeated characters (like "aaaa")

  if (isNonsense) {
    return []; // Return empty array to simulate no domains found
  }

  const maxResults = 50; // Limit to 50 results for better performance

  // Generate domain variations based on the keyword
  for (let i = 1; i <= maxResults; i++) {
    const randomExtension = extensions[Math.floor(Math.random() * extensions.length)];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    let domainName: string;

    // Generate different variations of the keyword
    if (i <= 10) {
      // Direct keyword + extension
      domainName = searchTerm + randomExtension;
    } else if (i <= 20) {
      // Keyword + numbers
      domainName = searchTerm + Math.floor(Math.random() * 100) + randomExtension;
    } else if (i <= 30) {
      // Keyword + common suffixes
      const suffixes = ["app", "site", "web", "online", "hub", "pro", "plus", "max", "go", "now"];
      const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
      domainName = searchTerm + suffix + randomExtension;
    } else if (i <= 40) {
      // Keyword + common prefixes
      const prefixes = ["my", "get", "go", "the", "best", "top", "new", "pro", "super", "mega"];
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      domainName = prefix + searchTerm + randomExtension;
    } else {
      // Keyword + random combinations
      const modifiers = ["pro", "app", "hub", "zone", "space", "world", "center", "lab", "studio", "works"];
      const modifier = modifiers[Math.floor(Math.random() * modifiers.length)];
      const number = Math.floor(Math.random() * 1000);
      domainName = searchTerm + modifier + number + randomExtension;
    }

    // Generate expiry date (random date between 1 month ago and 2 years from now)
    const now = new Date();
    const randomDays = Math.floor(Math.random() * 730) - 30; // -30 to +700 days
    const expiryDate = new Date(
      now.getTime() + randomDays * 24 * 60 * 60 * 1000,
    );

    domains.push({
      id: i,
      name: domainName,
      status: randomStatus,
      expiryDate: expiryDate.toISOString().split("T")[0], // YYYY-MM-DD format
      autoRenew: Math.random() > 0.3, // 70% chance of auto-renewal
      privacyEnabled: Math.random() > 0.4, // 60% chance of privacy enabled
    });
  }

  return domains;
};

/**
 * Simulates fetching domains from an API with search functionality
 * @param keyword - Optional search term to generate domains based on
 * @returns Promise<Domain[]> - Array of generated domains
 */
export const getDomains = async (keyword?: string): Promise<Domain[]> => {
  // Simulate server response time (200ms - 800ms)
  const responseTime = Math.random() * 600 + 200;
  await new Promise((resolve) => setTimeout(resolve, responseTime));

  // Simulate occasional server errors (5% chance)
  if (Math.random() < 0.05) {
    throw new Error("Server temporarily unavailable. Please try again later.");
  }

  // Generate domains based on the keyword
  const generatedDomains = generateDomains(keyword);

  // Add some randomness to simulate real-world data variations
  return generatedDomains.map((domain) => ({
    ...domain,
    // Occasionally add slight variations to make it feel more dynamic
    status:
      Math.random() < 0.02
        ? domain.status === "active"
          ? "pending"
          : domain.status
        : domain.status,
  }));
};

/**
 * Get a single domain by ID (simulates fetching a specific domain)
 * @param id - Domain ID
 * @param keyword - Optional keyword to generate domains from
 * @returns Promise<Domain | null> - The domain or null if not found
 */
export const getDomainById = async (id: number, keyword?: string): Promise<Domain | null> => {
  // Simulate server response time
  const responseTime = Math.random() * 300 + 100;
  await new Promise((resolve) => setTimeout(resolve, responseTime));

  const domains = generateDomains(keyword);
  const domain = domains.find((d) => d.id === id);
  return domain ?? null;
};

/**
 * Get domain statistics for dashboard
 * @param keyword - Optional keyword to generate domains from
 * @returns Promise<object> - Domain statistics
 */
export const getDomainStats = async (keyword?: string) => {
  // Simulate server response time
  const responseTime = Math.random() * 200 + 100;
  await new Promise((resolve) => setTimeout(resolve, responseTime));

  const domains = generateDomains(keyword);
  const activeCount = domains.filter((d) => d.status === "active").length;
  const expiredCount = domains.filter((d) => d.status === "expired").length;
  const pendingCount = domains.filter((d) => d.status === "pending").length;
  const suspendedCount = domains.filter(
    (d) => d.status === "suspended",
  ).length;

  const now = new Date();
  const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  const expiringSoon = domains.filter((d) => {
    const expiryDate = new Date(d.expiryDate);
    return expiryDate <= thirtyDaysFromNow && d.status === "active";
  }).length;

  return {
    total: domains.length,
    active: activeCount,
    expired: expiredCount,
    pending: pendingCount,
    suspended: suspendedCount,
    expiringSoon,
    autoRenewEnabled: domains.filter((d) => d.autoRenew).length,
    privacyEnabled: domains.filter((d) => d.privacyEnabled).length,
  };
};
