const products = [
  { id: 1, name: "Smartphone", price: 20000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsrGN-SJr7u0ap3q6sSDZ5VOjgG2PAdbKcLw&s" },
  { id: 2, name: "Laptop", price: 50000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqoNOucYWDVt-X2PLHOqbZu795sgg2yjYC9A&s" },
  { id: 3, name: "Smart Watch", price: 5000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5_BiytIY6-VeVqdfWWCSRUmu4_1cvU4Pmiw&s" },
  { id: 4, name: "Headphones", price: 3000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjv39bTiN9Y1zjNiu_5YX-JZ9FpbzfT2-qQA&s" },
  { id: 5, name: "Television (TV)", price: 40000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqt3py9Qgekw60QPkJirsF3jcCtqaDqP9LBw&s" },
  { id: 6, name: "Bluetooth Speaker", price: 2500, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu_usSteema_v60nva608fUAsbwUs77n8JUQ&s" },
  { id: 7, name: "Tablet", price: 15000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtAVknrKM4eI4ZGxgAJvT0NliZEQf8N6j8KQ&s" },
  { id: 8, name: "Gaming Mouse", price: 1200, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoiGVduFFPwqYnYDbGlYOCNaNNx93yso6U8w&s" },
  { id: 9, name: "Mechanical Keyboard", price: 3500, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz-poJ4pNFtoCOzLq0uYkv_22obsic8Tm8fA&s" },
  { id: 10, name: "Power Bank", price: 1500, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxzSZEjy6LDGW3dp7JYMQ2DybXjKUSJKDlCQ&s" },
  { id: 11, name: "Wireless Earbuds", price: 4000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnPwg5NUe0TM2BFuTcNt-m1z8lA0xpjZz_6A&s" },
  { id: 12, name: "Desktop Computer", price: 60000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKlI0lcnuSSfUJpExl2bGNeVUIQFyQoaL2jA&s" },
  { id: 13, name: "Monitor", price: 12000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTscIekqkUGakQIyL9E3CoeqO5GKCDNwAe4Bg&s" },
  { id: 14, name: "Printer", price: 8000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRafzeLpYeB4y0rxjR2ZKVDe6Kfot5YESZIA&s" },
  { id: 15, name: "Webcam", price: 2000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO5LOUe2sdhhfeuHEcBRRG_HDIiFtO5cZEZA&s" },
  { id: 16, name: "Router", price: 1800, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT66TL1s2d_Aw_uryGslfaKhYme2D9BQc8tCg&s" },
  { id: 17, name: "External Hard Drive", price: 5500, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxaM0M5T-Vzdd6c2YSYHrlFPupg1r648sjvw&s" },
  { id: 18, name: "USB Flash Drive", price: 800, image: "" },
  { id: 19, name: "Smart LED Bulb", price: 900, image: "https://www.google.com/imgres?q=smart%20LED%20bulb%20images&imgurl=https%3A%2F%2Fsm.pcmag.com%2Ft%2Fpcmag_me%2Freview%2Fa%2Faidot-link%2Faidot-linkin" },
  { id: 20, name: "Air Conditioner", price: 35000, image: "https://www.google.com/imgres?q=air%20conditioner%20%20images&imgurl=https%3A%2F%2Fpng.pngtree.com%2Fpng-vector%2F20250321%2Fourmid%2Fpngtree-summer-air-conditioning-refrigeration-evaporative-cooler-hvac-company-png-image_15821575.png&imgrefurl=https%3A%2F%2Fpngtree.com%2Fso%2Fair-conditioner&docid=HNy4uPAhxbOQ9M&tbnid=mmA1LcvldMARaM&vet=12ahUKEwi2tZ7Z87qTAxWDxDgGHXXVBpoQnPAOegQIERAB..i&w=504&h=360&hcb=2&ved=2ahUKEwi2tZ7Z87qTAxWDxDgGHXXVBpoQnPAOegQIERAB" },
  { id: 21, name: "Refrigerator", price: 30000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9tytX6U4zhXDdo38jAUNe60oIO4D-JZ9nsA&s" },
  { id: 22, name: "Washing Machine", price: 25000, image: "https://www.google.com/imgres?q=washing%20machine%20images&imgurl=https%3A%2F%2Fmedia.istockphoto.com%2Fid%2F1463361334%2Fphoto%2Fwashing-machine.jpg%3Fs%3D612x612%26w%3D0%26k%3D20%26c%3DXZbX6NeoxSvLldqyOFAm5yh0N-b5933E5wzfGRQtq_U%3D&imgrefurl=https%3A%2F%2Fwww.istockphoto.com%2Fphotos%2Fwashing-machine&docid=4IQg1RRcPLTpuM&tbnid=cBJWx3QlydOaIM&vet=12ahUKEwiMmIOE9LqTAxXQ2DgGHWpKLGcQnPAOegQIERAB..i&w=612&h=479&hcb=2&ved=2ahUKEwiMmIOE9LqTAxXQ2DgGHWpKLGcQnPAOegQIERAB" }

];

export default products;