package com.tisha.devflow.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(JwtAuthenticationFilter.class);
    private static final String BEARER_PREFIX = "Bearer ";

    private final JwtService jwtService;
    private final UserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain
    ) throws ServletException, IOException {
        try {
            resolveAuthentication(request).ifPresent(auth ->
                    SecurityContextHolder.getContext().setAuthentication(auth)
            );
        } catch (Exception ex) {
            log.warn(
                    "Unexpected error during JWT authentication for {} {}: {}",
                    request.getMethod(),
                    request.getRequestURI(),
                    ex.getMessage()
            );
            SecurityContextHolder.clearContext();
        }

        filterChain.doFilter(request, response);
    }

    private Optional<UsernamePasswordAuthenticationToken> resolveAuthentication(
            HttpServletRequest request
    ) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith(BEARER_PREFIX)) {
            return Optional.empty();
        }

        String jwt = authHeader.substring(BEARER_PREFIX.length()).trim();
        if (jwt.isEmpty()) {
            log.warn("Empty bearer token received for {} {}", request.getMethod(), request.getRequestURI());
            return Optional.empty();
        }

        if (!jwtService.isValidJwtFormat(jwt)) {
            log.warn(
                    "Malformed JWT ignored for {} {} (expected compact JWS with 3 segments)",
                    request.getMethod(),
                    request.getRequestURI()
            );
            return Optional.empty();
        }

        Optional<String> usernameOpt = jwtService.tryExtractUsername(jwt);
        if (usernameOpt.isEmpty()) {
            log.warn(
                    "Invalid JWT ignored for {} {} (unable to extract subject)",
                    request.getMethod(),
                    request.getRequestURI()
            );
            return Optional.empty();
        }

        if (SecurityContextHolder.getContext().getAuthentication() != null) {
            return Optional.empty();
        }

        String username = usernameOpt.get();
        try {
            UserDetails userDetails = userDetailsService.loadUserByUsername(username);
            if (!jwtService.isTokenValid(jwt, userDetails)) {
                log.warn(
                        "Expired or invalid JWT ignored for user {} on {} {}",
                        username,
                        request.getMethod(),
                        request.getRequestURI()
                );
                return Optional.empty();
            }

            UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                    userDetails,
                    null,
                    userDetails.getAuthorities()
            );
            authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
            return Optional.of(authToken);
        } catch (UsernameNotFoundException ex) {
            log.warn("JWT subject not found in database: {}", username);
            return Optional.empty();
        }
    }
}
