export async function uploadProductImage(data: FormData) {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
  const response = await fetch(`${backendUrl}/admin/images/upload`, {
    method: 'POST',
    credentials: "include",
    body: data, 
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to upload image');
  }
  return response.json();
}