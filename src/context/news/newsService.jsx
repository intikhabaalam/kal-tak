export const fetchNews = async (topic) => {
    const response = await fetch(`https://newsapi.org/v2/everything?q=${topic}&from=2025-07-06&sortBy=publishedAt&apiKey=37461c438d5e41fc8569de516ba4d829`)
    const data = await response.json()
    return data.articles
}
