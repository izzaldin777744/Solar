document.addEventListener("DOMContentLoaded", function () {
    let deviceTable = document.getElementById("deviceTable");

    function addRow() {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td><input type="text" class="deviceName" placeholder="اسم الجهاز"></td>
            <td><input type="number" class="deviceCount" value="1"></td>
            <td><input type="number" class="devicePower" placeholder="واط"></td>
            <td><input type="number" class="deviceHours" placeholder="ساعات"></td>
        `;
        deviceTable.appendChild(row);
    }

    for (let i = 0; i < 10; i++) {
        addRow();
    }

    document.getElementById("addRowBtn").addEventListener("click", addRow);

    document.getElementById("calculateBtn").addEventListener("click", function () {
        let totalConsumption = 0;
        let rows = document.querySelectorAll("#deviceTable tr");

        rows.forEach(row => {
            let count = parseFloat(row.querySelector(".deviceCount").value) || 1;
            let power = parseFloat(row.querySelector(".devicePower").value) || 0;
            let hours = parseFloat(row.querySelector(".deviceHours").value) || 0;
            totalConsumption += count * power * hours;
        });

        document.getElementById("totalConsumption").innerText = `الإجمالي: ${totalConsumption} Wh`;

        let panelPower = parseFloat(document.getElementById("panelPower").value) || 400;
        let sunHours = 5;
        let efficiency = 0.18;

        let requiredSolarPower = totalConsumption / (sunHours * efficiency);
        let numberOfPanels = Math.ceil(requiredSolarPower / panelPower);

        document.getElementById("panelRequirement").innerText = `عدد الألواح المطلوبة: ${numberOfPanels}`;

        let batteryCapacity = parseFloat(document.getElementById("batteryCapacity").value) || 200;
        let batteryVoltage = 12;
        let backupDays = 1;
        let batteryEfficiency = 0.9;

        let requiredBatteryCapacity = totalConsumption * backupDays / (batteryVoltage * batteryEfficiency);
        let numberOfBatteries = Math.ceil(requiredBatteryCapacity / batteryCapacity);

        document.getElementById("batteryRequirement").innerText = `عدد البطاريات المطلوبة: ${numberOfBatteries}`;

        // حساب العاكس المناسب بناءً على الحمل الكلي
        let inverterPower = Math.ceil(totalConsumption * 1.3);
        document.getElementById("inverterRequirement").innerText = `قدرة العاكس المطلوبة: ${inverterPower} W`;
    });
});
