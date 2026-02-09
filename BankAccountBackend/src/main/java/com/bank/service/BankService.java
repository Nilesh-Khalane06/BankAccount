package com.bank.service;

import com.bank.entity.Bank;

public interface BankService {

    //create account
    Bank createAccount(Bank bank);

    //view account By Id
    Bank viewById(long id);

    //update Balance
    String updateBalanceById(long id,Bank bank);

    //delete
    String deleteById(long id);
}
