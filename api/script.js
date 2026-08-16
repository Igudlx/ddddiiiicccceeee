const fs = require('fs');
const path = require('path');

module.exports = function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({
            error: 'Method not allowed'
        });
    }

    try {
        const scriptPath = path.join(
            process.cwd(),
            'private',
            'main.js'
        );

        const script = fs.readFileSync(scriptPath, 'utf8');

        res.setHeader('Content-Type', 'application/javascript');
        res.setHeader('Cache-Control', 'no-store');

        return res.status(200).send(script);

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: 'Failed to load script'
        });
    }
};
