export interface CustomConfig {
  galleryItems: any[] | null;
  premiumImages: Record<string, string> | null;
  heroImage: string | null;
  houseTypeImages: Record<string, string> | null;
  estateExteriorImage: string | null;
}

// Fetch master custom configuration directly from the server
export async function fetchServerConfig(): Promise<CustomConfig | null> {
  try {
    const res = await fetch('/api/config');
    if (!res.ok) throw new Error('Failed to fetch from server');
    return await res.json();
  } catch (error) {
    console.error('[Config Helper] Failed to fetch server config:', error);
    return null;
  }
}

// Save specific configuration key and value to the server (with real-time state merge)
export async function saveServerConfig<K extends keyof CustomConfig>(
  key: K,
  value: CustomConfig[K]
): Promise<boolean> {
  try {
    // 1. Read current complete configuration from server to avoid race conditions/overwriting
    const currentConfig = await fetchServerConfig();
    const mergedConfig: CustomConfig = {
      galleryItems: currentConfig?.galleryItems || null,
      premiumImages: currentConfig?.premiumImages || null,
      heroImage: currentConfig?.heroImage || null,
      houseTypeImages: currentConfig?.houseTypeImages || null,
      estateExteriorImage: currentConfig?.estateExteriorImage || null,
      [key]: value
    };

    // 2. Upload complete merged configuration back to server
    const response = await fetch('/api/config', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(mergedConfig)
    });

    if (!response.ok) throw new Error('Server responded with an error');
    const result = await response.json();
    return !!result.success;
  } catch (error) {
    console.error('[Config Helper] Failed to write config to server:', error);
    return false;
  }
}

// High-performance image compressor utility
// Compresses down to ~40KB - 90KB while holding incredible 1000px absolute clarity
export function compressImage(file: File, callback: (base64Url: string) => void) {
  const reader = new FileReader();
  reader.onload = (event) => {
    if (event.target?.result) {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        const MAX_DIMENSION = 1000; // Optimal luxury resolution for layout
        if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
          if (width > height) {
            height = Math.round((height * MAX_DIMENSION) / width);
            width = MAX_DIMENSION;
          } else {
            width = Math.round((width * MAX_DIMENSION) / height);
            height = MAX_DIMENSION;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          // Compress quality to 0.65 for high efficiency and crisp display
          const dataUrl = canvas.toDataURL('image/jpeg', 0.65);
          callback(dataUrl);
        } else {
          callback(event.target.result as string);
        }
      };
      img.onerror = () => {
        callback(event.target?.result as string);
      };
      img.src = event.target.result as string;
    }
  };
  reader.readAsDataURL(file);
}
