import { app } from './server.ts'
import { env } from '../env.ts'

app.listen(env.PORT,() => {
    console.log(`Server is running on port ${env.PORT}`)
    console.log(`Environment: ${env.APP_STAGE}`)
})

// // Handle uncaught exceptions and unhandled rejections
// process.on('uncaughtException', (error) => {
//     console.error('Uncaught exception:', error)
//     process.exit(1)
// })

// // Handle unhandled rejections
// process.on('unhandledRejection', (reason, promise) => {
//     console.error('Unhandled rejection at:', promise, 'reason:', reason)
//     process.exit(1)
// })
