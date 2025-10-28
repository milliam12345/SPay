package com.example.spay_backend.core.invoice.repository;

import com.example.spay_backend.core.invoice.model.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
@Repository
public interface IInvoiceRepository extends JpaRepository<Invoice, UUID> {
    List<Invoice> findAllInvoicesByActive(Boolean active);
    Optional<Invoice> findInvoiceByIdAndActive(UUID id, Boolean active);
}
