// Data awal demonstrasi (akun, teknisi, layanan, sparepart)
const awal=()=>({seq:100,sesi:null,
users:[{id:1,nama:'Owner G10',username:'admin',password:'admin123',telepon:'081364400169',role:'owner'},{id:2,nama:'Budi Santoso',username:'budi',password:'budi123',telepon:'081234567890',role:'pelanggan'}],
teknisi:[{id:1,nama:'Hendra Wijaya',keahlian:'Mesin & Tune Up'},{id:2,nama:'Agus Pratama',keahlian:'AC & Kelistrikan'},{id:3,nama:'Riko Saputra',keahlian:'Kaki-kaki & Rem'}],
layanan:[['Ganti Oli',150000],['Service AC',350000],['Tune Up',400000],['Perbaikan Kaki-kaki',500000],['Ganti Kampas Rem',100000]].map((x,i)=>({id:i+1,nama:x[0],harga:x[1]})),
sparepart:[['Oli Mesin 4L',120000],['Filter Oli',45000],['Kampas Rem Depan',200000],['Busi (per pcs)',35000],['Freon AC',80000]].map((x,i)=>({id:i+1,nama:x[0],harga:x[1]})),
booking:[]});
