from rest_framework import serializers
from .models import *

class PelangganSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pelanggan
        fields = '__all__'


class ProdukSerializer(serializers.ModelSerializer):
    class Meta:
        model = Produk
        # fields = '__all__'
        fields = ['id_produk', 'kategori']


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = '__all__'


# class OrderSerializer(serializers.ModelSerializer):
#     pelanggan = PelangganSerializer()
#     produk = ProdukSerializer(many=True, source='produk.all')

#     class Meta:
#         model = Order
#         fields = ['pelanggan', 'produk', 'total_pembayaran', 'status_pembayaran']


class OrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = "__all__"