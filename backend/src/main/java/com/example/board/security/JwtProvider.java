package com.example.board.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;

@Component
public class JwtProvider {

    private final SecretKey key;

    private final long expiration;

    public JwtProvider(
            @Value("${jwt.secret}") String secret,
            @Value("${jwt.expiration}") long expiration
    ) {

        this.key = Keys.hmacShaKeyFor(secret.getBytes());

        this.expiration = expiration;
    }

    /**
     * JWT 생성
     */
    public String createToken(
            Long userId,
            String loginId,
            String nickname
    ) {

        Date now = new Date();

        Date expireDate = new Date(now.getTime() + expiration);

        return Jwts.builder()
                .setSubject(loginId)
                .claim("userId", userId)
                .claim("nickname", nickname)
                .setIssuedAt(now)
                .setExpiration(expireDate)
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();

    }

    /**
     * 토큰 검증
     */
    public boolean validateToken(String token) {

        try {

            Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws(token);

            return true;

        } catch (Exception e) {

            return false;

        }

    }

    /**
     * Claims 얻기
     */
    private Claims getClaims(String token) {

        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();

    }

    /**
     * userId
     */
    public Long getUserId(String token) {

        return getClaims(token)
                .get("userId", Long.class);

    }

    /**
     * loginId
     */
    public String getLoginId(String token) {

        return getClaims(token)
                .getSubject();

    }

    /**
     * nickname
     */
    public String getNickname(String token) {

        return getClaims(token)
                .get("nickname", String.class);

    }

    /**
     * Refresh Token 생성
     */
    public String createRefreshToken() {

        Date now = new Date();

        Date expireDate =
                new Date(now.getTime() + 1000L * 60 * 60 * 24 * 14);

        return Jwts.builder()
                .setIssuedAt(now)
                .setExpiration(expireDate)
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();

    }

}