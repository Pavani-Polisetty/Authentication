import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://mltsfovyuxhhkqiozfws.supabase.co";
const supabaseKey = "sb_publishable_8WR-lYp3d2aBZqRRydzriQ_n5aBgyH3";

export const supabase = createClient(supabaseUrl, supabaseKey);
