//Generate JWT , Validate JWT , Extract user email
package com.weeklyreport.weeklyreport.security;

import com.weeklyreport.weeklyreport.entity.User;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;



@Service
public class JwtService {
    @Value("${jwt.secret}")
    private String secret;



    @Value("${jwt.expiration}")
    private long expiration;



    private SecretKey getKey(){

        return Keys.hmacShaKeyFor(
                secret.getBytes()
        );

    }




    public String generateToken(User user){


        return Jwts.builder()

                .subject(
                        user.getEmail()
                )

                .claim(
                        "role",
                        user.getRole()
                                .getName()
                                .name()
                )


                .issuedAt(
                        new Date()
                )

                .expiration(
                        new Date(
                                System.currentTimeMillis()
                                        + expiration
                        )
                )

                .signWith(
                        getKey()
                )

                .compact();

    }





    public String extractUsername(
            String token
    ){

        return Jwts.parser()

                .verifyWith(
                        getKey()
                )

                .build()

                .parseSignedClaims(token)

                .getPayload()

                .getSubject();

    }





    public boolean validateToken(
            String token
    ){

        try{

            Jwts.parser()

                    .verifyWith(getKey())

                    .build()

                    .parseSignedClaims(token);


            return true;


        }
        catch(Exception e){

            return false;

        }

    }
}
