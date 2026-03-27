using Z_PURCHASE_ORDER_SERVICE from './external/Z_PURCHASE_ORDER_SERVICE.cds';

service Z_PURCHASE_ORDER_SERVICE_MAIN {
    @readonly
    entity Z_PURCHASE_ORDER as
        projection on Z_PURCHASE_ORDER_SERVICE.Z_PURCHASE_ORDER {
            key PONumber,
            key POItem,
                PRNumber,
                PRItem,
                Material,
                Vendor,
                OrderedQuantity,
                POOrderValue,
                GRNo,
                GRLineItem,
                GRDate,
                GRQuantity,
                InvoiceNo,
                InvoiceItem,
                InvoiceDate,
                InvoiceAmt,
                InvoiceQuantity,
                DeliveryDate,
                TaxPercent,
                PODate,
                PurchaseOrg,
                PurchaseGrp,
                PaymentTerms,
                SupplierName,
                SupplierCity,
                SupplierStreet,
                SupplierCountry,
                DeliveryPlant,
                DeliveryCity,
                DeliveryStreet,
                DeliveryCountry
        };
}
