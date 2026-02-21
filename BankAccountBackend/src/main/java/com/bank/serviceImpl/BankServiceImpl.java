package com.bank.serviceImpl;

import com.bank.entity.Bank;
import com.bank.exception.AccountNotFoundException;
import com.bank.repository.BankRespository;
import com.bank.service.BankService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class BankServiceImpl implements BankService {
    @Autowired
    private BankRespository bankRespository;

    @Override
    public Bank createAccount(Bank bank) {
        Bank saved = bankRespository.save(bank);
        return saved;
    }

    @Override
    public Bank viewById(long id) {
         return  bankRespository.findById(id).orElseThrow(() -> new AccountNotFoundException("account not found : " + id));
    }

    @Override
    public String updateBalanceById(long id, Bank bank) {
        Bank foundfromdb = bankRespository.findById(id).orElseThrow(() -> new AccountNotFoundException("account not found"));
        foundfromdb.setBandHolderName(bank.getBandHolderName());
        foundfromdb.setAccountType(bank.getAccountType());
        foundfromdb.setBalance(bank.getBalance());
        foundfromdb.setOpenDate(bank.getOpenDate());
        bankRespository.save(foundfromdb);
        return "saved successfully";
    }

    @Override
    public String deleteById(long id) {
        Optional<Bank> byId = bankRespository.findById(id);
        bankRespository.deleteById(id);
        return "deleted successfully";
    }

    @Override
    public Page<Bank> getAllAccount(int page, int size) {
       return bankRespository.findAll(PageRequest.of(page,size));
    }
}
