// Dirección y clave pública del proyecto. Pueden estar a la vista: lo que protege los datos son
// las reglas de supabase/voltara.sql. La clave secreta (sb_secret_…) nunca va aquí.
export const CLOUD_URL='https://botggnvexbiixypqetto.supabase.co';
export const CLOUD_KEY='sb_publishable_EWZ7oDQV1Qg8sAZbCChM6A_elrnfWdI';
const ref=new URL(CLOUD_URL).hostname.split('.')[0];
// La biblioteca de la nube se descarga solo si hay una sesión o se llega desde un correo.
export const cloudNeeded=()=>!!localStorage.getItem(`sb-${ref}-auth-token`)||/access_token=|error_code=/.test(location.hash);
