import { useEffect, useRef, useState } from "react";

function ImageLightbox() {

// Stores the image selected by the visitor
const [image, setImage] = useState<{
src: string;
alt: string;
} | null>(null);

const dialogRef = useRef<HTMLDialogElement>(null);

// Detects clicks on images across the website
useEffect(() => {

function handleImageClick(event: MouseEvent) {

const target = event.target;

if (!(target instanceof HTMLImageElement)) return;

// Excludes navigation, logos and linked images
if (target.closest("nav, header, footer, a, button, dialog")) return;

// Opens the selected image
setImage({
src: target.currentSrc || target.src,
alt: target.alt
});

}

document.addEventListener("click", handleImageClick);

return () => {
document.removeEventListener("click", handleImageClick);
};

}, []);

// Opens the lightbox when an image is selected
useEffect(() => {

if (image && !dialogRef.current?.open) {
dialogRef.current?.showModal();
}

}, [image]);

// Closes the enlarged image
function closeImage() {
dialogRef.current?.close();
setImage(null);
}

// Displays the enlarged photograph
return (

<dialog
ref={dialogRef}
className="image-lightbox"
aria-label="Enlarged image"
onClose={() => setImage(null)}
onClick={(event) => {
if (event.target === event.currentTarget) closeImage();
}}
>

<button
className="image-lightbox-close"
onClick={closeImage}
aria-label="Close enlarged image"
>
×
</button>

{image && (
<img
src={image.src}
alt={image.alt}
/>
)}

</dialog>

);

}

export default ImageLightbox;