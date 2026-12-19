const express = require('express');
const app =express();

app.get("/",(req,res)=>{
    res.send("Hello Server is Starterd");
})

app.get('/add', (req, res) => {

    const startTime = performance.now();

    let result = 0;

    for (let i = 0; i < 1000000000; i++) {
        result += i;
    }

    const endTime = performance.now();

    const executionTime = endTime - startTime;

    res.send(`
        <h1>Calculation Completed!</h1>
        <p>Result: ${result}</p>
        <p>Execution Time: ${executionTime.toFixed(2)} ms</p>
    `);
});


app.listen(3000,()=>{
    console.log("server is started on port 3000");
})


//command to expriment the vertical scaling using docker

// # 1. Navigate to project
// cd D:\SystemDesign\vertical-scaling

// # 2. Start original Node.js server
// npm start

// # 3. Build Docker image (run in a NEW PowerShell window)
// docker build -t vertical-scaling-app .

// # 4. Check Docker images
// docker images

// # 5. Run configuration A (limited resources)
// docker run -d --name vertical-low --cpus="0.5" --memory="256m" -p 3001:3000 vertical-scaling-app

// # 6. Check running containers
// docker ps

// # 7. Check resource usage
// docker stats vertical-low

// # 8. Stop configuration A
// docker stop vertical-low

// # 9. Remove configuration A
// docker rm vertical-low

// # 10. Run configuration B (increased resources)
// docker run -d --name vertical-high --cpus="2" --memory="1g" -p 3002:3000 vertical-scaling-app

// # 11. Check resource usage
// docker stats vertical-high