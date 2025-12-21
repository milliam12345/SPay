package com.example.spay_backend.core.payment.service;

import com.example.spay_backend.core.invoice.model.Invoice;
import com.example.spay_backend.core.invoice.service.IInvoiceService;
import com.example.spay_backend.core.payment.model.Payment;
import com.example.spay_backend.core.payment.repository.IPaymentRepository;
import com.example.spay_backend.core.util.payment.EPayment;
import lombok.RequiredArgsConstructor;
import org.hibernate.ObjectNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.*;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements IPaymentService {

    private final IPaymentRepository paymentRepository;
    private  final IInvoiceService invoiceService;

    @Override
    public Payment paymentSave(Payment thePayment) {
        Payment savePayment = paymentRepository.save(thePayment);

        Invoice theInvoice = new Invoice();
        theInvoice.setPayment(savePayment);
        theInvoice.setInvoiceNumber(generateInvoiceNumber());
        invoiceService.saveInvoice(theInvoice);

        return savePayment;

    }
    public String generateInvoiceNumber(){
        return  "INV-" + LocalDate.now().toString().replace("-","") +"-"+ (int)(Math.random()*100000);
    }

    @Override
    public Payment paymentUpdate(Payment thePayment) {
       Payment foundPayment = findPaymentByIdAndActive(thePayment.getId(), Boolean.TRUE);
       if(!Objects.isNull(foundPayment)){
           foundPayment.setProducer(thePayment.getProducer());
           foundPayment.setServices(thePayment.getServices());
           foundPayment.setPaymentDate(thePayment.getPaymentDate());
           foundPayment.setPaymentStatus(thePayment.getPaymentStatus());
           foundPayment.setAmount(thePayment.getAmount());
           foundPayment.setClientName(thePayment.getClientName());
           foundPayment.setNbrService(thePayment.getNbrService());
           foundPayment.setClientPhoneNumber(thePayment.getClientPhoneNumber());
           return paymentRepository.save(foundPayment);
       }
        throw new ObjectNotFoundException(Payment.class,"Payment not found");
    }

    @Override
    public Payment paymentDelete(Payment thePayment) {
        Payment foundPayment = findPaymentByIdAndActive(thePayment.getId(), Boolean.TRUE);
        if(!Objects.isNull(foundPayment)){
            foundPayment.setActive(Boolean.FALSE);
            return paymentRepository.save(foundPayment);
        }
        throw new ObjectNotFoundException(Payment.class,"Payment not found");
    }

    @Override
    public Payment findPaymentByIdAndActive(UUID id, Boolean active) {
        Payment thePayment = paymentRepository.findPaymentByIdAndActive(id, Boolean.TRUE)
                .orElseThrow(() -> new ObjectNotFoundException(Payment.class,"Payment not found"));
        return thePayment;
    }

    @Override
    public Page<Payment> findPaymentByActive(Boolean active, Pageable pageable) {
        return paymentRepository.findPaymentByActive(active, pageable);
    }

    @Override
    public long countAllLocationByState(Boolean state) {
        return paymentRepository.countAllByActive(state);
    }

    @Override
    public List<Payment> findAllByPaymentStatusAndState(EPayment paymentStatus, Boolean state) {
        return paymentRepository.findAllByPaymentStatusAndActive(paymentStatus, Boolean.TRUE);
    }

    @Override
    public List<Payment> findAllByStateAndPaymentStatusAndDate(Boolean active, EPayment paymentStatus, Date start, Date end) {
        return paymentRepository.findAllByActiveAndPaymentStatusAndDate(Boolean.TRUE, paymentStatus, start, end);
    }

    @Override
    public List<Payment> findAllByProducer_IdAndState(UUID producerId, Boolean active) {
        return paymentRepository.findAllByProducer_IdAndActive(producerId, Boolean.TRUE);
    }

    @Override
    public List<Payment> findAllByProducerAndDateAndState(UUID producerId, Date start, Date end, Boolean active) {
        return paymentRepository.findAllByProducerAndDateAndActive(producerId, start, end, Boolean.TRUE);
    }

    @Override
    public List<Payment> findAllByServices_IdAndState(UUID servicesId, Boolean active) {
        return paymentRepository.findAllByServices_IdAndActive(servicesId, Boolean.TRUE, Sort.by(Sort.Direction.DESC, "paymentDate"));
    }

    @Override
    public List<Payment> findAllByServicesAndDateAndState(UUID producerId, Date start, Date end, Boolean active) {
        return paymentRepository.findAllByServicesAndDateAndActive(producerId, start, end, Boolean.TRUE);
    }

    @Override
    public List<Object[]> findServiceReportDate(Date start, Date end, Boolean active) {
        return paymentRepository.findServiceReportDate(start, end, active);
    }

    @Override
    public List<Object[]> findProducerReportDate(Date start, Date end, Boolean active) {
        return paymentRepository.findProducerReportDate(start, end, active);
    }

    @Override
    public List<Payment> finPaymentReportDate(Date start, Date end, Boolean active) {
        return paymentRepository.finPaymentReportDate(start, end, active);
    }

    @Override
    public double sumAmountByDateRange(Date start, Date end, Boolean active) {
        return paymentRepository.sumAmountByDateRange(start, end, active);
    }

    @Override
    public double sumAmountToday(Boolean active) {
        return paymentRepository.sumAmountToday(active);
    }

    @Override
    public List<Object[]> sumSalesByDateRange(Date start, Date end, Boolean active) {
        return paymentRepository.sumSalesByDateRange(start, end, active);

    }



    @Override
    public List<Object[]> sumSalesByWeek(Boolean active) {
        LocalDate today = LocalDate.now();
        LocalDate startOfWeek = today.with(DayOfWeek.MONDAY);
        LocalDate endOfWeek = today.with(DayOfWeek.SUNDAY);

        Date start = Date.from(startOfWeek.atStartOfDay(ZoneId.systemDefault()).toInstant());
        Date end = Date.from(endOfWeek.atTime(23,59,59).atZone(ZoneId.systemDefault()).toInstant());

        List<Object[]> weeklySales = paymentRepository.sumSalesByWeek(start, end, active);

        Map<LocalDate, Double> salesMap = new LinkedHashMap<>();
        for (int i = 0; i < 7; i++) {
            salesMap.put(startOfWeek.plusDays(i), 0.0);
        }
        for (Object[] row : weeklySales) {
            LocalDate day = ((java.sql.Date) row[0]).toLocalDate();
            Double amount = ((Number) row[1]).doubleValue();
            salesMap.put(day, amount);
        }

        List<Object[]> result = new ArrayList<>();
        salesMap.forEach((date, amount) -> result.add(new Object[]{date, amount}));
        return result;
    }
}
