type Row = Record<string, any>;

function sampleBuyers(): Row[] {
  const now = new Date();
  return [
    {
      id: "b-1",
      created_at: new Date(now.getTime() - 1000 * 60 * 60 * 24).toISOString(),
      full_name: "Amit Sharma",
      company_name: "Sharma Chemicals",
      mobile: "+91-9876543210",
      email: "amit@example.com",
      chemical_name: "Acetic Acid",
      quantity: 100,
      quantity_unit: "kg",
      delivery_location: "Mumbai",
      documents_uploaded: ["sample-buyer-doc-1.pdf"],
      status: "new",
    },
    {
      id: "b-2",
      created_at: new Date(now.getTime() - 1000 * 60 * 60 * 48).toISOString(),
      full_name: "Neha Patel",
      company_name: "Neha Labs",
      mobile: "+91-9123456780",
      email: "neha@example.com",
      chemical_name: "Hydrochloric Acid",
      quantity: 50,
      quantity_unit: "L",
      delivery_location: "Ahmedabad",
      documents_uploaded: [],
      status: "contacted",
    },
  ];
}

function sampleSellers(): Row[] {
  const now = new Date();
  return [
    {
      id: "s-1",
      created_at: new Date(now.getTime() - 1000 * 60 * 60 * 8).toISOString(),
      full_name: "Ravi Kumar",
      company_name: "Ravi Traders",
      mobile: "+91-9988776655",
      email: "ravi@example.com",
      chemical_name: "Sodium Chloride",
      available_quantity: 200,
      quantity_unit: "kg",
      quoted_price: 20,
      price_unit: "INR/kg",
      stock_location: "Delhi",
      documents_uploaded: ["sample-seller-doc-1.pdf"],
      status: "new",
    },
  ];
}

class MockBuilder {
  table: string;
  data: Row[];
  filters: Array<(r: Row) => boolean> = [];
  selected: string[] | null = null;
  orderBy: { key: string; asc: boolean } | null = null;

  constructor(table: string, data: Row[]) {
    this.table = table;
    this.data = data;
  }

  select(cols?: string | string[], opts?: any) {
    if (!cols) {
      this.selected = null;
    } else if (typeof cols === "string") {
      // string like "id, created_at, full_name"
      this.selected = cols.split(',').map(s => s.trim());
    } else {
      this.selected = cols;
    }
    return this;
  }

  ilike(field: string, pattern: string) {
    const pat = pattern.replace(/%/g, '').toLowerCase();
    this.filters.push((r) => (String(r[field] ?? "").toLowerCase().includes(pat)));
    return this;
  }

  eq(field: string, value: any) {
    this.filters.push((r) => String(r[field] ?? "") === String(value));
    return this;
  }

  order(key: string, opts?: { ascending?: boolean }) {
    this.orderBy = { key, asc: opts?.ascending ?? true };
    return this;
  }

  range(from: number, to: number) {
    const rows = this._applyFilters();
    const slice = rows.slice(from, to + 1);
    return Promise.resolve({ data: slice, count: rows.length });
  }

  // make the builder awaitable: `await builder` returns { data }
  then(resolve: any, _reject: any) {
    const rows = this._applyFilters();
    return Promise.resolve({ data: rows, count: rows.length }).then(resolve);
  }

  _applyFilters() {
    let rows = [...this.data];
    for (const f of this.filters) rows = rows.filter(f);
    if (this.orderBy) {
      rows.sort((a, b) => {
        const av = a[this.orderBy!.key];
        const bv = b[this.orderBy!.key];
        if (av === bv) return 0;
        if (av == null) return 1;
        if (bv == null) return -1;
        if (this.orderBy!.asc) return av > bv ? -1 : 1; // descending by default in original app
        return av > bv ? 1 : -1;
      });
    }
    if (this.selected && this.selected.length > 0) {
      rows = rows.map(r => {
        const out: Row = {};
        for (const k of this.selected!) {
          out[k] = r[k];
        }
        return out;
      });
    }
    return rows;
  }
}

export function createMockSupabase() {
  const buyers = sampleBuyers();
  const sellers = sampleSellers();

  return {
    from(table: string) {
      if (table === "buyer_inquiries") return new MockBuilder(table, buyers);
      if (table === "seller_inquiries") return new MockBuilder(table, sellers);
      return new MockBuilder(table, []);
    },
    // minimal storage mock for service-role behavior (if used)
    storage: {
      from(_bucket: string) {
        return {
          createSignedUrl: async (key: string, _expiresSeconds: number) => ({ data: { signedUrl: `https://via.placeholder.com/600x120?text=${encodeURIComponent(key)}` }, error: null }),
        };
      },
    },
  } as any;
}
