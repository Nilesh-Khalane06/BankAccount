package com.bank.service;

import com.bank.entity.Bank;
import org.springframework.data.domain.Page;

import java.util.List;

public interface BankService {

    //create account
    Bank createAccount(Bank bank);

    //view account By Id
    Bank viewById(long id);

    //update Balance
    String updateBalanceById(long id,Bank bank);

    //delete
    String deleteById(long id);

    //viewAll Accounts
    Page<Bank> getAllAccount(int page,int size);
}
