import 'package:centim/domain/services/bank_sync_service.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('sense connexions a la resposta, no s\'inventa cap connexió', () {
    // Les Functions d'abans del multi connexió enviaven només `accounts` i
    // l'app en feia una connexió "caixabank". Ja no existeixen: cap connexió
    // fantasma amb un banc fix.
    final state = BankConnectionState.fromMap({
      'validUntil': null,
      'connections': [],
      'groupAccounts': [],
    });

    expect(state.connections, isEmpty);
    expect(state.accounts, isEmpty);
  });

  test('una connexió sense etiqueta fa servir el nom del banc', () {
    final state = BankConnectionState.fromMap({
      'connections': [
        {'connectionId': 'bbva-1', 'aspspName': 'BBVA', 'accounts': []},
      ],
    });

    expect(state.connections.single.label, 'BBVA');
  });

  test('dues sessions es fusionen en quatre comptes sense perdre la ruta', () {
    final state = BankConnectionState.fromMap({
      'validUntil': '2026-10-21T00:00:00Z',
      'connections': [
        _connection(
          id: 'caixabank',
          label: 'Eloi',
          accountKeys: ['eloi-1717', 'eloi-9071'],
        ),
        _connection(
          id: 'caixabank-jose',
          label: 'Jose',
          accountKeys: ['jose-2607', 'jose-5934'],
        ),
      ],
    });

    expect(state.connections, hasLength(2));
    expect(state.accounts, hasLength(4));
    expect(
      state.accounts
          .where((account) => account.connectionId == 'caixabank-jose')
          .map((account) => account.accountKey),
      ['jose-2607', 'jose-5934'],
    );
    expect(
      state.accounts.map((account) => account.selectionKey).toSet(),
      hasLength(4),
    );
  });

  test('la petició de sync inclou la sessió propietària del compte', () {
    final request = BankAccountRequest(
      key: 'jose-2607',
      connectionId: 'caixabank-jose',
      dateFrom: '2026-07-01',
    );

    expect(request.toMap(), {
      'key': 'jose-2607',
      'connectionId': 'caixabank-jose',
      'dateFrom': '2026-07-01',
    });
  });
}

Map<String, dynamic> _connection({
  required String id,
  required String label,
  required List<String> accountKeys,
}) =>
    {
      'connectionId': id,
      'label': label,
      'validUntil': '2026-10-21T00:00:00Z',
      'status': 'connected',
      'accounts': [
        for (final key in accountKeys)
          {
            'connectionId': id,
            'connectionLabel': label,
            'accountKey': key,
            'ibanMasked': 'ES****${key.substring(key.length - 4)}',
            'name': label,
            'sync': true,
          },
      ],
    };
