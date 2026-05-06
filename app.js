// Actualiza el campo IV visualmente según el modo
function toggleIV() {
    const mode = document.getElementById('cipherMode').value;
    const ivInput = document.getElementById('inputIV');
    const ivReqBadge = document.getElementById('ivReqBadge');
    
    if (mode === 'ECB') {
        ivInput.disabled = true;
        ivInput.value = "";
        ivInput.placeholder = "No aplica para modo ECB";
        ivReqBadge.className = "badge opt";
        ivReqBadge.innerText = "Opcional (ECB)";
    } else {
        ivInput.disabled = false;
        ivInput.placeholder = "Ej. LkbsRcNEQHngqBxJ (16 chars)";
        ivReqBadge.className = "badge req";
        ivReqBadge.innerText = "Requerido (CBC)";
    }
}

// Actualiza las restricciones visuales y de HTML de la clave
function updateKeyRestriction() {
    const keySize = document.getElementById('keySize').value;
    const inputKey = document.getElementById('inputKey');
    const keyLenBadge = document.getElementById('keyLenBadge');

    let requiredChars = keySize / 8; // 128bit = 16, 192bit = 24, 256bit = 32
    
    // Cambiamos el límite en el input HTML
    inputKey.maxLength = requiredChars;
    // Avisamos visualmente
    keyLenBadge.innerText = `Exactamente ${requiredChars} caracteres`;
}

function ejecutarAccion(accion) {
    const text = document.getElementById('inputText').value;
    const key = document.getElementById('inputKey').value;
    const keySize = parseInt(document.getElementById('keySize').value); 
    const mode = document.getElementById('cipherMode').value;
    const ivText = document.getElementById('inputIV').value; 
    const resultBox = document.getElementById('resultBox');
    const outputText = document.getElementById('outputText');

    // 1. VALIDACIÓN GENERAL
    if (!text) {
        alert("El campo de texto es requerido.");
        return;
    }

    // 2. VALIDACIÓN DE LONGITUD DE CLAVE
    let requiredKeyChars = keySize / 8;
    if (key.length !== requiredKeyChars) {
        alert(`❌ Error: Para AES-${keySize}, la clave DEBE tener exactamente ${requiredKeyChars} caracteres. Actualmente tiene ${key.length}.`);
        return;
    }

    // 3. VALIDACIÓN DE IV EN MODO CBC
    if (mode === 'CBC') {
        if (ivText.length !== 16) {
            alert(`❌ Error: En el modo CBC, el Vector de Inicialización (IV) DEBE tener exactamente 16 caracteres. Actualmente tiene ${ivText.length}.`);
            return;
        }
    }

    try {
        const aes = new AES(key, keySize);
        
        if (accion === 'cifrar') {
            const hexResult = aes.encrypt(text, mode, ivText);
            resultBox.classList.remove('hidden');
            document.querySelector('.result-header h3').innerText = "AES Encrypted Output (Hex)";
            outputText.value = hexResult.toUpperCase();
            
        } else if (accion === 'descifrar') {
            const plainTextResult = aes.decrypt(text, mode, ivText);
            resultBox.classList.remove('hidden');
            document.querySelector('.result-header h3').innerText = "AES Decrypted Output (Text)";
            outputText.value = plainTextResult;
        }
        
        document.getElementById('btnCopy').innerText = "Copy";
        
    } catch (error) {
        alert("Error en la operación. Verifica tus datos de entrada.");
        console.error(error);
    }
}

function copiarResultado() {
    const outputText = document.getElementById('outputText');
    const btnCopy = document.getElementById('btnCopy');

    outputText.select();
    outputText.setSelectionRange(0, 99999); 

    navigator.clipboard.writeText(outputText.value).then(() => {
        btnCopy.innerText = "Copied!";
        setTimeout(() => { btnCopy.innerText = "Copy"; }, 2000);
    });
}