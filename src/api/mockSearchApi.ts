const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const mockSearchApi = async (query: string) => {
    await delay(800);

    if (!query) return [];

    const data = [
        { id: 1, name: "Apple" },
        { id: 2, name: "Banana" },
        { id: 3, name: "Mango" },
        { id: 4, name: "Pineapple" },
        { id: 5, name: "Strawberry" },
        { id: 6, name: "pears" },
        { id: 7, name: "Papaya" },
        { id: 8, name: "Pomegranate" },
        { id: 9, name: "Water apple" },
    ];

    return data.filter((item) =>
        //exact searching 
        item.name.toLowerCase().startsWith(query.toLowerCase())
        //partial searching
        // item.name.toLowerCase().includes(query.toLowerCase())
    );
};

