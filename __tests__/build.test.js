import fs from 'fs'

let distDir

beforeAll(() => {
  if (!fs.existsSync('./dist')) {
    throw new Error('./dist folder does not exist')
  }
  distDir = fs.readdirSync('./dist')
})

describe('./dist/ folder', () => {
  let distCSS, distMap, distJS

  beforeAll(() => {
    distCSS = distDir.filter(i => i.match(/\.css$/))
    distMap = distDir.filter(i => i.match(/\.map$/))
    distJS = distDir.filter(i => i.match(/\.js$/))
  })

  it('is not empty', () => {
    expect(distDir).not.toBeNull()
    expect(distDir.length).not.toBe(0, 'The ./dist/ folder should not be empty')
  })

  it('contains source maps', () => {
    for (const file of distCSS) {
      if (file.includes('support')) { continue }
      expect(distMap).toContain(`${file}.map`, `Source map for ${file} is missing`)
    }
  })

  it('contains corresponding JS files', () => {
    for (const file of distCSS) {
      expect(distJS).toContain(file.replace('.css', '.js'), `JS file corresponding to ${file} is missing`)
    }
  })

  it('contains stats folder', () => {
    expect(distDir).toContain('stats', 'The ./dist/ folder should contain a stats/ subfolder')
  })
})

describe('./dist/stats/ folder', () => {
  let statsDir

  beforeAll(() => {
    if (!fs.existsSync('./dist/stats')) {
      throw new Error('./dist/stats folder does not exist')
    }
    statsDir = fs.readdirSync('./dist/stats')
  })

  it('is not empty', () => {
    expect(statsDir).not.toBeNull()
    expect(statsDir.length).not.toBe(0, 'The ./dist/stats/ folder should not be empty')
  })

  it('contains a CSS file for each stat file', () => {
    for (const file of statsDir) {
      const expectedCSS = file.replace('.json', '.css')
      expect(distDir).toContain(expectedCSS, `CSS file ${expectedCSS} corresponding to ${file} is missing in ./dist/`)
    }
  })
})
