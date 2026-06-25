export const runtime = 'nodejs'

async function upload(formData) {
  'use server'

  const file = formData.get('file')
  if (!file || typeof file === 'string') {
    throw new Error('missing file')
  }

  console.log(`File name: ${file.name} size: ${file.size}`)
}

export default function NodePage() {
  return (
    <main>
      <h1>Node runtime Server Action</h1>
      <form action={upload} encType="multipart/form-data">
        <input name="file" type="file" />
        <button type="submit">Upload</button>
      </form>
    </main>
  )
}
