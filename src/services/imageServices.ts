import { getSupabaseClient } from "@/lib/supabase";

export async function uploadTripImage(
    tripId: number,
    file: File,
): Promise<string> {
    const supabase = getSupabaseClient();
    const bucket = process.env.SUPABASE_BUCKET;

    if (!bucket) {
        throw new Error("Bucket Supabase manquant.");
    }

    const extensions: Record<string, string> = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
    };

    const extension = extensions[file.type];

    if (!extension) {
        throw new Error("Format d’image non accepté.");
    }

    const filePath = `${tripId}/${crypto.randomUUID()}.${extension}`;

    const { data, error } = await supabase.storage
        .from(bucket)
        .upload(filePath, file, {
            contentType: file.type,
            upsert: false,
        });

    if (error) {
        throw new Error(error.message);
    }

    const { data: publicData } = supabase.storage
        .from(bucket)
        .getPublicUrl(data.path);

    return publicData.publicUrl;
}