const baseUrl = 'http://43.138.198.247:8080'



const server: Record<string, <T>(url: string, data: unknown) => Promise<T>> = {
  post: (url: string, data: unknown) => {
    return window.api.fetch(baseUrl + url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
  }
}

export default server
