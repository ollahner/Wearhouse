package rest.warehouse;

import rest.model.WarehouseData;
import rest.model.ProductData;
import java.util.ArrayList;
import java.util.List;

public class WarehouseSimulation {

    private double getRandomDouble( int inMinimum, int inMaximum ) {

        double number = ( Math.random() * ( (inMaximum-inMinimum) + 1 )) + inMinimum;
        double rounded = Math.round(number * 100.0) / 100.0;
        return rounded;

    }

    private int getRandomInt( int inMinimum, int inMaximum ) {

        double number = ( Math.random() * ( (inMaximum-inMinimum) + 1 )) + inMinimum;
        Long rounded = Math.round(number);
        return rounded.intValue();

    }

    public WarehouseData getData(String inID) {
        WarehouseData data = new WarehouseData();
        data.setWarehouseID(inID);
        data.setWarehouseName("Linz Bahnhof");
        data.setWarehouseAddress("Bahnhofsstrasse 27/9");
        data.setWarehousePostalCode("4020");
        data.setWarehouseCity("Linz");
        data.setWarehouseCountry("Austria");

        List<ProductData> products = new ArrayList<>();
        products.add(createProduct("00-443175", "Bio Orangensaft Sonne", "Getraenk", getRandomInt(2000, 3000), "Packung 1L"));
        products.add(createProduct("00-871895", "Bio Apfelsaft Gold", "Getraenk", getRandomInt(3000, 4000), "Packung 1L"));
        products.add(createProduct("01-926885", "Ariel Waschmittel Color", "Waschmittel", getRandomInt(400, 600), "Packung 3KG"));
        products.add(createProduct("00-316253", "Persil Discs Color", "Waschmittel", getRandomInt(1000, 1500), "Packung 700G"));
        data.setProductData(products);

        return data;
    }

    private ProductData createProduct(String id, String name, String category, int quantity, String unit) {
        ProductData product = new ProductData();
        product.setProductID(id);
        product.setProductName(name);
        product.setProductCategory(category);
        product.setProductQuantity(quantity);
        product.setProductUnit(unit);
        return product;
    }
}