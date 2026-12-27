import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function submitBookingRequest(request) {
  if (!supabase) {
    throw new Error("Online booking requests are not configured yet. Please contact the property directly.");
  }

  const { data, error } = await supabase.functions.invoke("booking-request", {
    body: request,
  });

  if (error) {
    throw new Error("We couldn't submit your request. Please try again or contact the property directly.");
  }
  if (!data?.bookingId) {
    throw new Error("The request could not be confirmed as received. Please contact the property before retrying.");
  }

  return data;
}
