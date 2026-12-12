const getGames = async (req, res) => {
    try {
        const response = await fetch('https://www.freetogame.com/api/games');
        const json = await response.json();
        console.log(json);
        res.json(json);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch games' });
    }
    
};


    const getGameById = async (req, res) => {
    try {
        const id = req.params.id;
        const gameResponse = await fetch(`https://www.freetogame.com/api/game?id=${id}`);
        const gameJson = await gameResponse.json();
        console.log(gameJson);
        res.json(gameJson);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch game' });
    }
};


module.exports = {
    getGames,
    getGameById

};
