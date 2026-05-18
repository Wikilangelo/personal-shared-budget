export type Locale = "it" | "en";

export const defaultLocale: Locale = "it";

export const dictionaries = {
  it: {
    app: {
      name: "Personal Shared Budget",
      month: "Maggio 2024",
    },
    nav: {
      dashboard: "Dashboard",
      add: "Aggiungi",
      transactions: "Transazioni",
      overview: "Overview",
      more: "Altro",
    },
    dashboard: {
      title: "Dashboard",
      greeting: "Ciao, Michelangelo",
      subtitle: "Ecco come sta andando il mese.",
      totalExpenses: "Spese totali",
      balance: "Saldo mese",
      income: "Entrate",
      expenses: "Uscite",
      personal: "Personali",
      shared: "Condivise",
      recent: "Ultime transazioni",
      quickAdd: "Aggiungi transazione",
      comparedToLastMonth: "Rispetto ad Aprile",
    },
    transactions: {
      title: "Transazioni",
      subtitle: "Movimenti ordinati e facili da leggere.",
      search: "Cerca transazioni...",
      filters: "Filtri",
      today: "Oggi",
      week: "Questa settimana",
      earlier: "Precedenti",
    },
    add: {
      title: "Aggiungi transazione",
      subtitle: "Inserimento rapido e senza attrito.",
    },
    overview: {
      title: "Overview mese",
      subtitle: "Una vista leggera per capire dove stanno andando i soldi.",
    },
    filters: {
      title: "Filtri e ricerca",
      subtitle: "Affina la lista senza appesantire l'esperienza.",
    },
    categories: {
      title: "Categorie",
      subtitle: "Aggiungi e modifica le categorie.",
      edit: "Modifica",
      add: "Aggiungi categoria",
    },
    more: {
      title: "Altro",
      subtitle: "Profilo, impostazioni e categorie.",
    },
  },
  en: {
    app: {
      name: "Personal Shared Budget",
      month: "May 2024",
    },
    nav: {
      dashboard: "Dashboard",
      add: "Add",
      transactions: "Transactions",
      overview: "Overview",
      more: "More",
    },
    dashboard: {
      title: "Dashboard",
      greeting: "Hi, Michelangelo",
      subtitle: "Here is how the month is going.",
      totalExpenses: "Total expenses",
      balance: "Monthly balance",
      income: "Income",
      expenses: "Expenses",
      personal: "Personal",
      shared: "Shared",
      recent: "Recent transactions",
      quickAdd: "Add transaction",
      comparedToLastMonth: "Compared with April",
    },
    transactions: {
      title: "Transactions",
      subtitle: "Movements organized for quick reading.",
      search: "Search transactions...",
      filters: "Filters",
      today: "Today",
      week: "This week",
      earlier: "Earlier",
    },
    add: {
      title: "Add transaction",
      subtitle: "Fast entry with low friction.",
    },
    overview: {
      title: "Monthly overview",
      subtitle: "A calm view of where the money is going.",
    },
    filters: {
      title: "Filters and search",
      subtitle: "Refine the list without adding clutter.",
    },
    categories: {
      title: "Categories",
      subtitle: "Add and edit categories.",
      edit: "Edit",
      add: "Add category",
    },
    more: {
      title: "More",
      subtitle: "Profile, settings and categories.",
    },
  },
} as const;

export function getDictionary(locale: Locale = defaultLocale) {
  return dictionaries[locale];
}
