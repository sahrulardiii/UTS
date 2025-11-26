from django.db import models

class Pelanggan(models.Model):
    id_pelanggan = models.AutoField(primary_key=True)
    nama = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    alamat = models.TextField()

    def __str__(self):
        return self.nama


class Produk(models.Model):
    id_produk = models.AutoField(primary_key=True)
    nama_produk = models.CharField(max_length=255)
    kategori = models.CharField(max_length=100)
    harga = models.DecimalField(max_digits=10, decimal_places=2)
    stok = models.IntegerField()
    deskripsi = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.nama_produk


class Order(models.Model):
    id_order = models.AutoField(primary_key=True)
    pelanggan = models.ForeignKey(Pelanggan, on_delete=models.CASCADE, related_name='orders')
    produk = models.ManyToManyField(Produk, through='OrderItem')
    tanggal_order = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order {self.id_order} by {self.pelanggan.nama}"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE)
    produk = models.ForeignKey(Produk, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField()

    def __str__(self):
        return f"{self.produk.nama_produk} x {self.quantity}"

