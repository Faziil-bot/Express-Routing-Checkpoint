function workingHours(req, res, next) {
    const now = new Date();
    const day = now.getDay();        // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hour = now.getHours();      // 0 - 23

    const isWeekday = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWeekday && isWorkingHour) {
        next();
    } else {
        res.status(403).send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Closed</title>
                <style>
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        height: 100vh;
                        margin: 0;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                        text-align: center;
                    }
                    h1 { font-size: 3rem; margin-bottom: 0.5rem; }
                    p { font-size: 1.2rem; opacity: 0.9; }
                    .clock { font-size: 4rem; margin: 1rem 0; }
                </style>
            </head>
            <body>
                <div class="clock">🕐</div>
                <h1>We're Closed</h1>
                <p>Our web application is only available during working hours.</p>
                <p><strong>Monday – Friday, 9:00 AM – 5:00 PM</strong></p>
                <p>Current time: ${now.toLocaleString()}</p>
            </body>
            </html>
        `);
    }
}

module.exports = workingHours;