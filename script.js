const CLOUD_NAME = "YOUR_CLOUD_NAME";
const UPLOAD_PRESET = "YOUR_UPLOAD_PRESET";

const uploadBtn = document.getElementById("uploadBtn");
const imageInput = document.getElementById("imageInput");
const output = document.getElementById("output");
const gallery = document.getElementById("gallery");
const progress = document.getElementById("progress");
const copyBtn = document.getElementById("copyBtn");

let uploadedLinks = [];

uploadBtn.addEventListener("click", async () => {

    const files = imageInput.files;

    if (!files.length) {
        alert("Select images first");
        return;
    }

    uploadedLinks = [];
    gallery.innerHTML = "";
    output.value = "";

    for (let i = 0; i < files.length; i++) {

        progress.innerHTML = `Uploading ${i + 1} / ${files.length}`;

        const formData = new FormData();

        formData.append("file", files[i]);
        formData.append("upload_preset", UPLOAD_PRESET);

        try {

            const res = await fetch(
                `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await res.json();

            uploadedLinks.push(data.secure_url);

            output.value += data.secure_url + "\n";

            const img = document.createElement("img");
            img.src = data.secure_url;

            gallery.appendChild(img);

        } catch (err) {
            console.error(err);
        }
    }

    progress.innerHTML = "Upload Complete";

});

copyBtn.addEventListener("click", () => {

    navigator.clipboard.writeText(output.value);

    alert("Links copied!");

});