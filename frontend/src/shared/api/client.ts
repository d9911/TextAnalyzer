
export async function getHealth() {
  const res = await fetch('http://localhost:3001/health')
  return res.json()
}