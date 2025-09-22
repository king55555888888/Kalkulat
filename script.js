// Tunggu sampai semua elemen HTML sudah dimuat
document.addEventListener('DOMContentLoaded', function() {

    // Ambil elemen input dan tombol dari HTML berdasarkan id
    const num1Input = document.getElementById('num1');   // input angka pertama
    const num2Input = document.getElementById('num2');   // input angka kedua
    const addButton = document.getElementById('add');    // tombol tambah
    const subtractButton = document.getElementById('subtract'); // tombol kurang
    const multiplyButton = document.getElementById('multiply'); // tombol kali
    const divideButton = document.getElementById('divide');     // tombol bagi
    const resultElement = document.getElementById('result');    // tempat menampilkan hasil
    
    // Jika tombol tambah diklik → jalankan fungsi calculate dengan operator '+'
    addButton.addEventListener('click', function() {
        calculate('+');
    });
  
    // Jika tombol kurang diklik → jalankan fungsi calculate dengan operator '-'
    subtractButton.addEventListener('click', function() {
        calculate('-');
    });
    
    // Jika tombol kali diklik → jalankan fungsi calculate dengan operator '*'
    multiplyButton.addEventListener('click', function() {
        calculate('*');
    });
    
    // Jika tombol bagi diklik → jalankan fungsi calculate dengan operator '/'
    divideButton.addEventListener('click', function() {
        calculate('/');
    });
    
    
    // Fungsi utama untuk menghitung
    function calculate(operator) {
        // Ambil nilai dari input lalu ubah jadi angka (float)
        const num1 = parseFloat(num1Input.value);
        const num2 = parseFloat(num2Input.value);
        
        // Validasi: jika input bukan angka → tampilkan pesan error
        if (isNaN(num1) || isNaN(num2)) {
            resultElement.textContent = 'Input tidak valid. harap masukan angka yang benar!!';
            return; // hentikan fungsi
        }
        
        let result;
        
        // Pilih operasi sesuai operator
        switch(operator) {
            case '+':
                result = num1 + num2; // penjumlahan
                break;
            case '-':
                result = num1 - num2; // pengurangan
                break;
            case '*':
                result = num1 * num2; // perkalian
                break;
            case '/':
                // Pengecekan khusus: pembagian tidak boleh dengan 0
                if (num2 === 0) {
                    resultElement.textContent = 'Tidak bisa dibagi 0';
                    return;
                }
                result = num1 / num2; // pembagian
                break;
            default:
                result = 0; // default jika operator tidak dikenali
        }
        
        // Tampilkan hasil ke layar:
        // jika hasil bilangan bulat → tampilkan langsung
        // jika desimal → tampilkan 2 angka di belakang koma
        if (Number.isInteger(result)) {
            resultElement.textContent = result;
        } else {
            resultElement.textContent = result.toFixed(2);
        }
    }
});
