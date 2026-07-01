import { spawn } from 'child_process'
import path from 'path'

const chatbotDir = path.resolve(__dirname, '../../../HellodocChatbot')

const proc = spawn('python', ['app.py'], {
  cwd: chatbotDir,
  stdio: 'inherit',
  shell: true,
})

proc.on('error', (err) => {
  console.warn('[HelloDoc] Failed to start Python chatbot:', err.message)
  console.warn('[HelloDoc] Ensure Python is installed and run "python app.py" manually in HellodocChatbot/')
})

proc.on('exit', (code) => {
  if (code !== 0) {
    console.warn(`[HelloDoc] Python chatbot exited with code ${code}`)
  }
})

console.log('[HelloDoc] Chatbot server starting on http://localhost:8000 ...')
