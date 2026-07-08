export async function chooseImage(count: number = 9): Promise<string[]> {
  return new Promise((resolve, reject) => {
    uni.chooseImage({
      count,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        resolve(res.tempFilePaths)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

export async function uploadImage(filePath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    uniCloud.uploadFile({
      filePath,
      cloudPath: `images/${Date.now()}_${Math.random().toString(36).substr(2, 9)}.png`,
      success: (res) => {
        resolve(res.fileID)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

export async function uploadImages(filePaths: string[]): Promise<string[]> {
  const results: string[] = []
  for (const filePath of filePaths) {
    const result = await uploadImage(filePath)
    results.push(result)
  }
  return results
}

export async function previewImage(urls: string[], current?: string) {
  uni.previewImage({
    urls,
    current: current || urls[0]
  })
}
