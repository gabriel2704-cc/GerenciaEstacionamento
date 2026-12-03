const { Model } = require('objection');

class Usuario extends Model {
    static get tableName() {
        return 'usuarios';
    }

    static get idColumn() {
        return 'email';
    }
}

module.exports = Usuario;
