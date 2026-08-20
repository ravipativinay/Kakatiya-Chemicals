import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL as string | undefined;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string | undefined;

let supabase: any;
if (!url || !key) {
	// Lightweight mock for client-side demo: provides `storage.from(...).upload`.
	supabase = {
		storage: {
			from: (_bucket: string) => ({
				upload: async (path: string, _file: any) => ({ data: { path }, error: null }),
				getPublicUrl: (p: string) => ({ publicUrl: `https://via.placeholder.com/600x120?text=${encodeURIComponent(p)}` }),
			}),
		},
		auth: {
			signInWithOtp: async (opts: any) => ({ data: { user: null }, error: null }),
		},
	} as any;
} else {
	supabase = createClient(url, key);
}

export default supabase;
