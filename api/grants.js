import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    const response = await fetch('https://api.grants.gov/v1/api/search2', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        keyword: "",
        filters: { oppStatuses: ["forecasted","posted"] },
        sortBy: "postedDate",
        sortOrder: "desc",
        pageNumber: 1,
        pageSize: 5
      })
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch grants" });
  }
}
