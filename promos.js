const secretLibrary = {
    "QWRtaW4yNzgzNDU=": { prize: 500000, title: "Администратор", isSecret: true }, 
    "d3hCRUNxOH5YWFYz": { prize: "infinity", title: "Разработчик", isSecret: true }, 
    "U1RBUlQ=": { prize: 5000, title: "Новичок" },
    "TUlMTEVSOQ==": { prize: 1000000, title: "Миллионер" },
    "TFVDS1k=": { prize: 10000, title: "Везунчик" },
    "Q0FTSU5P": { prize: 777, title: "Азартный" },
    "WkFWT0Q=": { prize: 3500, title: "Трудяга" },
    "U0hBVkVSTUE=": { prize: 100, title: "Ценитель шаурмы" },
    "Qk9NWkg=": { prize: 1, title: "Житель вокзала" },
    "VEVTTEE=": { prize: 50000, title: "Илон Маск" }
};

window.checkSecretCode = function(input) {
    try {
        const encodedInput = btoa(input.trim());
        if (secretLibrary[encodedInput]) {
            return { ...secretLibrary[encodedInput], id: encodedInput };
        }
    } catch(e) { return null; }
    return null;
};

