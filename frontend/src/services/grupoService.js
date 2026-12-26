const baseUrl = 'http://localhost:8080/grupo'


const getGrupos = async ({ token }) => {
    const options = {
        method: "GET",
        headers: {'Authorization': `Bearer ${token}`}
    }

    const response = await fetch(baseUrl, options)

    if (response.status != '302') throw new Error("Fetch failed")

    return await response.json()
}


export default { getGrupos }