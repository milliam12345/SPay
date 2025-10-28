package com.example.spay_backend.core.invoice.service;

import com.example.spay_backend.core.invoice.model.Invoice;

import java.util.List;
import java.util.UUID;

public interface IInvoiceService {
    Invoice findInvoiceByIdAndActive(UUID id, Boolean active);
    Invoice saveInvoice(Invoice invoice);
    List<Invoice> findAllInvoicesByState(Boolean active);
}
