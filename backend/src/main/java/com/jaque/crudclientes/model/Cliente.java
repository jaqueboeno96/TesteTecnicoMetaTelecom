package com.jaque.crudclientes.model;

import jakarta.persistence.*;

@Entity
public class Cliente {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;

    private String nome;
    private String empresa;
    private String email;
    private String telefone;
    private String tipoServico;

    //Getters e Setters

    public Long getId(){
        return id;
    }
    
    public void setId (Long id){
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome){
        this.nome = nome;
    }

    public String getEmpresa(){
        return empresa;
    }

    public void setEmpresa(String empresa){
        this.empresa = empresa;
    }
    
    public String getEmail(){
        return email;
    }

    public void setEmail(String email){
        this.email = email;
    }

    public String getTelefone(){
        return telefone;
    }

    public void setTelefone(String telefone){
        this.telefone = telefone;
    }

    public String getTipoServico(){
        return tipoServico;
    }

    public void setTipoServico(String tipoServico){
        this.tipoServico = tipoServico;
    }
}

