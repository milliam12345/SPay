package com.example.spay_backend.core.invoice.service;

import com.example.spay_backend.core.invoice.model.Invoice;
import com.example.spay_backend.core.invoice.repository.IInvoiceRepository;
import lombok.RequiredArgsConstructor;
import org.hibernate.ObjectNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class InvoiceServiceImpl implements IInvoiceService{

    private final IInvoiceRepository invoiceRepository;

    @Override
    public Invoice findInvoiceByIdAndActive(UUID id, Boolean active) {
        Invoice theInvoice = invoiceRepository.findInvoiceByIdAndActive(id,Boolean.TRUE)
                .orElseThrow(() -> new ObjectNotFoundException(Invoice.class,"INVOICE NOT FOUND"));
        return theInvoice;
    }

    @Override
    public Invoice saveInvoice(Invoice invoice) {
        return invoiceRepository.save(invoice);
    }

    @Override
    public List<Invoice> findAllInvoicesByState(Boolean active) {
        return invoiceRepository.findAllInvoicesByActive(active);
    }
}
