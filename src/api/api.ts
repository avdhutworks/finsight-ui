const BASE_URL = "http://localhost:8080/api/v1";

export const uploadPdf = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${BASE_URL}/finSight/upload/pdf`, {
    method: "POST",
    body: formData,
  });

  return res.text();
};

export const askQuestion = async (question: string): Promise<string> => {
  const res = await fetch(`${BASE_URL}/finSight/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });

  return res.text();
};

export const getInsights = async (): Promise<any> => {
  const res = await fetch(`${BASE_URL}/insights`);
  return res.json();
};