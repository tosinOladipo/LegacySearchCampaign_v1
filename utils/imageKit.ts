import 'dotenv/config';
import ImageKit from "imagekit";



var imagekit = new ImageKit({
    publicKey : process.env.IMAGEKIT_URL_PUBLIC_KEY!,
    privateKey : process.env.IMAGEKIT_URL_PRIVATE_KEY!,
    urlEndpoint : process.env.IMAGEKIT_URL_ENDPOINT!
});


export const uploadImage = async (image: File) => {
  const bytes = await image.arrayBuffer();
  const buffer = Buffer.from(bytes)
    try {
        const uploadImageFile = await imagekit.upload({
            file:buffer,
            fileName:Date.now().toString(),
            isPublished:true
        })
        return uploadImageFile.url
    } catch (error) {
        
    }
};
