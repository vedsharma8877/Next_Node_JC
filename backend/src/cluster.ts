import cluster from 'cluster';
import os from 'os';
import { startServer } from './server';

const numCPUs = os.cpus().length;

if (cluster.isPrimary) {
    console.log(`🔧 Master process ${process.pid} is running`);
    console.log(`🚀 Forking ${numCPUs} workers...`);

    // Fork workers
    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();
    }

    // Handle worker exit
    cluster.on('exit', (worker, code, signal) => {
        console.log(`⚠️  Worker ${worker.process.pid} died (${signal || code}). Restarting...`);
        cluster.fork();
    });

    // Handle worker online
    cluster.on('online', (worker) => {
        console.log(`✅ Worker ${worker.process.pid} is online`);
    });

} else {
    // Workers can share any TCP connection
    // In this case, it's an HTTP server
    startServer();

    console.log(`👷 Worker ${process.pid} started`);
}
